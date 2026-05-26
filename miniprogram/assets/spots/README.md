# 景点图片素材命名清单

把景点封面图放在当前 `spots` 文件夹，把识别测试图放到对应的 `recognition` 子文件夹。下面的文件名可以直接复制后重命名图片。

## 封面图，放在 spots 根目录

```text
cover_yinghua_01.jpg
cover_old_library_01.jpg
cover_science_building_01.webp
```

对应关系：

```text
cover_yinghua_01.jpg           樱花大道 / 老斋舍封面
cover_old_library_01.jpg       老图书馆封面
cover_science_building_01.webp  理学楼封面
```

## 樱花大道 / 老斋舍识别图

放到：

```text
recognition/sakura-road/
```

文件名：

```text
rec_yinghua_01.jpg
rec_yinghua_02.jpg
rec_yinghua_03.jpg
rec_yinghua_04.jpg
rec_yinghua_05.jpg
```

建议画面：

```text
rec_yinghua_01.jpg  老斋舍正面拱门 + 樱花
rec_yinghua_02.jpg  老斋舍侧面红窗 + 灰墙
rec_yinghua_03.jpg  樱花大道斜角全景
rec_yinghua_04.jpg  无樱花季节的老斋舍立面
rec_yinghua_05.jpg  台阶、拱门、建筑局部组合图
```

## 老图书馆识别图

放到：

```text
recognition/old-library/
```

文件名：

```text
rec_oldlib_01.jpg
rec_oldlib_02.jpg
rec_oldlib_03.jpg
rec_oldlib_04.jpg
rec_oldlib_05.jpg
```

建议画面：

```text
rec_oldlib_01.jpg  老图书馆正面全景
rec_oldlib_02.jpg  屋顶与飞檐局部
rec_oldlib_03.jpg  台阶视角仰拍
rec_oldlib_04.jpg  侧面建筑轮廓
rec_oldlib_05.jpg  阴天或人流较多情况下的测试图
```

## 理学楼识别图

放到：

```text
recognition/science-building/
```

文件名：

```text
rec_science_01.webp
rec_science_02.webp
rec_science_03.webp
rec_science_04.webp
rec_science_05.webp
```

建议画面：

```text
rec_science_01.webp  理学楼正面全景
rec_science_02.webp  穹顶与屋顶局部
rec_science_03.webp  红窗、灰墙与绿色琉璃瓦局部
rec_science_04.webp  建筑侧面轮廓
rec_science_05.webp  九一二操场附近视角
```

说明：当前理学楼封面是 `.webp` 格式，识别测试图也先使用 `.webp`，项目里的 `knowledge.js` 已同步为 `.webp` 路径。
