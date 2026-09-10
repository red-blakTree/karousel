# Karousel
可滚动的平铺（tiling）KWin 脚本。在带鱼屏等超宽屏幕上尤其好用。
配合[这个几何变化动画特效](https://github.com/peterfajdiga/kwin4_effect_geometry_change)可以让窗口变化带上过渡动画。

https://github.com/peterfajdiga/karousel/assets/22796326/2ab62d18-09c7-45f9-8fda-e5e36b8d7a02

可滚动的平铺窗口管理器会平铺窗口，但不会把窗口宽度撑满，而是把宽度交给用户自己控制。
在宽度允许时，窗口会自动居中；宽度不够时，可以横向滚动浏览。

类似的窗口管理器还有 [PaperWM](https://github.com/paperwm/PaperWM)、
[Niri](https://github.com/YaLTeR/niri)，以及
[Cardboard](https://gitlab.com/cardboardwm/cardboard)。

## 依赖

Karousel 需要以下 QML 模块：
- QtQuick 6.0
- org.kde.kwin 3.0
- org.kde.notification 1.0

## 已知限制

- 不支持多屏幕
- 不支持位于「所有桌面」的窗口
- 不支持同时位于多个活动的窗口

## 安装

先安装 _org.kde.notification_ QML 模块（Ubuntu 上是 _qml-module-org-kde-notifications_ 包）。

然后下载[最新版本](https://github.com/peterfajdiga/karousel/releases/latest)，解压到 _~/.local/share/kwin/scripts/_ 目录。

或者克隆本仓库后运行 `make install`（需要 node 和 pnpm）。

## 快捷键

快捷键可以和 KWin 自身的快捷键一起在 KDE 系统设置里配置。
以下是默认快捷键：

| 快捷键                      | 操作                                                                |
| ---                      | ---                                                               |
| Meta+Space               | 切换浮动                                                              |
| Meta+G                   | 切换所有窗口浮动                                                          |
| Meta+A                   | 焦点左移                                                              |
| Meta+D                   | 焦点右移 (与 KDE 默认快捷键冲突，可能需要手动重新绑定)                                   |
| Meta+W                   | 焦点上移 (与 KDE 默认快捷键冲突，可能需要手动重新绑定)                                   |
| Meta+S                   | 焦点下移 (与 KDE 默认快捷键冲突，可能需要手动重新绑定)                                   |
| （未分配）                    | 焦点移到网格中的下一个窗口                                                     |
| （未分配）                    | 焦点移到网格中的上一个窗口                                                     |
| Meta+Home                | 焦点移到开头                                                            |
| Meta+End                 | 焦点移到末尾                                                            |
| Meta+Shift+A             | 窗口左移 (会把窗口移出或移入列)                                                 |
| Meta+Shift+D             | 窗口右移 (会把窗口移出或移入列)                                                 |
| Meta+Shift+W             | 窗口上移                                                              |
| Meta+Shift+S             | 窗口下移                                                              |
| （未分配）                    | 把窗口移到网格中的下一个位置                                                    |
| （未分配）                    | 把窗口移到网格中的上一个位置                                                    |
| Meta+Shift+Home          | 把窗口移到开头                                                           |
| Meta+Shift+End           | 把窗口移到末尾                                                           |
| （未分配）                    | 向上增大窗口高度                                                          |
| （未分配）                    | 向下增大窗口高度                                                          |
| Meta+X                   | 切换聚焦列的堆叠布局 (只显示活动窗口)                                              |
| Meta+Ctrl+Shift+A        | 列左移                                                               |
| Meta+Ctrl+Shift+D        | 列右移                                                               |
| Meta+Ctrl+Shift+Home     | 把列移到开头                                                            |
| Meta+Ctrl+Shift+End      | 把列移到末尾                                                            |
| （未分配）                    | 把列移到下一个桌面                                                         |
| （未分配）                    | 把列移到上一个桌面                                                         |
| Meta+Ctrl++              | 增大列宽                                                              |
| Meta+Ctrl+-              | 减小列宽                                                              |
| （未分配）                    | 把列宽增至最大                                                           |
| （未分配）                    | 把列宽减到最小                                                           |
| Meta+R                   | 循环切换预设列宽                                                          |
| Meta+Shift+R             | 反向循环切换预设列宽                                                        |
| Meta+Ctrl+X              | 均分可见列的宽度                                                          |
| Meta+Ctrl+A              | 把左侧的列挤进屏幕 (与 KDE 默认快捷键冲突，可能需要手动重新绑定)                              |
| Meta+Ctrl+D              | 把右侧的列挤进屏幕                                                         |
| Meta+Alt+Return          | 使聚焦窗口居中 (滚动到让聚焦窗口位于屏幕中央)                                          |
| Meta+Alt+A               | 向左滚动一列                                                            |
| Meta+Alt+D               | 向右滚动一列                                                            |
| Meta+Alt+PgUp            | 向左滚动                                                              |
| Meta+Alt+PgDown          | 向右滚动                                                              |
| Meta+Alt+Home            | 滚动到开头                                                             |
| Meta+Alt+End             | 滚动到末尾                                                             |
| Meta+Ctrl+Return         | 把 Karousel 网格移到当前屏幕                                               |
| （未分配）                    | 把当前列及其后所有列移到下一个桌面                                                 |
| （未分配）                    | 把当前列及其后所有列移到上一个桌面                                                 |
| Meta+[N]                 | 焦点移到第 N 列 (与 KDE 默认快捷键冲突，可能需要手动重新绑定)                              |
| Meta+Shift+[N]           | 把窗口移到第 N 列 (需要根据你的键盘布局手动重新绑定，例如 Meta+Shift+1 → Meta+!)            |
| Meta+Ctrl+Shift+[N]      | 把列移到第 N 个位置 (需要根据你的键盘布局手动重新绑定，例如 Meta+Ctrl+Shift+1 → Meta+Ctrl+!) |
| Meta+Ctrl+Shift+F[N]     | 把列移到第 N 个桌面                                                       |
| Meta+Ctrl+Shift+Alt+F[N] | 把当前列及其后所有列移到第 N 个桌面                                               |
