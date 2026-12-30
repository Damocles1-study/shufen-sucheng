# 数分速成

**[在线打开复习页](https://damocles1-study.github.io/shufen-sucheng/)** · [拖动黎曼和](https://damocles1-study.github.io/shufen-sucheng/#/p/L6) · [分步推导](https://damocles1-study.github.io/shufen-sucheng/#/p/L1) · [14 天路线](https://damocles1-study.github.io/shufen-sucheng/#/plan)

数学分析复习时，我想把「这一步为什么成立」留在题目旁边。这里可以一行一行看提示，也能在图上改参数，写下卡住的理由，隔一段时间再做。

[![和式极限的实际交互视图，二十三个窄矩形逼近曲线下面积](docs-preview/sum.jpg)](https://damocles1-study.github.io/shufen-sucheng/#/p/L6)

*在「怎么一步步想到这个方法」里把滑块调到 23。矩形面积之和约为 0.68240，曲线下面积是 ln 2。把条数继续调大，看看差距怎样变。*

## 把一道题留给明天

打开[第 L1 题](https://damocles1-study.github.io/shufen-sucheng/#/p/L1)，先不看完整解答。点「逐步揭示」，每次按「下一步」前，先在纸上写出下一行。卡住就点「笔记」，只记自己写不下去的那一步，选「还不会」。

下次打开[错题集](https://damocles1-study.github.io/shufen-sucheng/#/wrong)，从白纸重新做。能独立写完再改成「会了」。需要查公式时，可以直接打开[速查表](https://damocles1-study.github.io/shufen-sucheng/#/cheat)。

[![十四天路线中前两天已点完成，后续练习仍可打开](docs-preview/route.jpg)](https://damocles1-study.github.io/shufen-sucheng/#/plan)

*按题型安排的 14 天路线。完成标记方便接着练，不会代替单题的掌握状态。图中使用全新浏览器的演示进度。*

## 在本机使用

原来的复习页把知识、例题和三套模拟卷放在一起，后来加入漫画式的章节提示和交互图。公式由 KaTeX 渲染，首次使用需要网络。个人笔记、设置和掌握情况只保存在当前浏览器对应站点。清理浏览器数据或更换地址前请留好自己的笔记。

在已有项目目录运行 `python3 -m http.server 8080 --bind 127.0.0.1`，访问 `http://127.0.0.1:8080/`。网页无需编译。HTTPS 站点可使用缓存，只有数分速成当前安装路径下的历史版本参与自动清理。

前端和测试借助 AI 编写。历史学习资料归原权利人所有。这里展示的是程序运行的可调图像和路线页，没有另行打包课件或试卷。

## 复验缓存与笔记

`node tests/scope.cjs` 在内存里模拟缓存升级。[真实浏览器测试](tests/browser.cjs)另建临时上下文，检查旧版键、两个其他缓存、刷新后笔记和错题重练。保留上面的服务，在装有 Chrome 的独立副本执行以下命令。

```sh
npm install --no-save --package-lock=false playwright
node tests/browser.cjs
```
