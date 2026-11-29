---
sitemap: false
title: Markdown 指南
permalink: /zh/markdown/
author_profile: true
---

## 主要文件与目录

- 站点设置在 `_config.yml`，顶部菜单在 `_data/navigation.yml`。
- 独立页面位于 `_pages/`。论文、项目、文章、课程和演讲分别位于 `_publications/`、`_portfolio/`、`_posts/`、`_teaching/` 和 `_talks/`。
- 页脚位于 `_includes/footer.html`。PDF 等静态文件保存在 `files/`。
- 头像为 `images/profile.png`，可在站点设置中修改。

## 使用提示

Markdown 页面使用 `.md` 扩展名，HTML 页面使用 `.html`。打开[提交记录](https://github.com/academicpages/academicpages.github.io/commits/master)，即可查看 GitHub 最近一次 Jekyll 构建的状态。绿色对勾表示成功，橙色圆点表示构建中，红叉表示出错，没有图标表示尚未构建。

## 参考资料

[Liquid 语法指南](https://shopify.github.io/liquid/tags/control-flow/)

## Markdown 示例

### 三级标题

#### 四级标题

##### 五级标题

###### 六级标题

## 块引用

单行引用示例：

> 引用可以让原话独立成段。

## 表格

### 表格一

| 条目            | 年份   |                                                              |
| --------         | ------ | ------------------------------------------------------------ |
| [John Doe](#)    | 2016   | 条目说明                          |
| [Jane Doe](#)    | 2019   | 条目说明                          |
| [Doe Doe](#)     | 2022   | 条目说明                          |

### 表格二

| Header1 | Header2 | Header3 |
|:--------|:-------:|--------:|
| cell1   | cell2   | cell3   |
| cell4   | cell5   | cell6   |
|-----------------------------|
| cell1   | cell2   | cell3   |
| cell4   | cell5   | cell6   |
|=============================|
| Foot1   | Foot2   | Foot3   |

## 定义列表

术语名称
:   术语释义。

初创企业
:   初创企业是探索可复用、可扩展商业模式的公司或临时组织。

#dowork
:   这句话由 Rob Dyrdek 和保镖 Christopher “Big Black” Boykins 创造，可以用来自勉或鼓励朋友。

现场直播
:   让 Bill O’Reilly 来[解释](https://www.youtube.com/watch?v=O_HyZ5aW76c)。

## 嵌套无序列表

  * 条目一
      * 条目一
          * 条目一
          * 条目二
          * 条目三
          * 条目四
      * 条目二
      * 条目三
      * 条目四
  * 条目二
  * 条目三
  * 条目四

## 嵌套有序列表

  1. 条目一
      1. 条目一
          1. 条目一
          2. 条目二
          3. 条目三
          4. 条目四
      2. 条目二
      3. 条目三
      4. 条目四
  2. 条目二
  3. 条目三
  4. 条目四

## 按钮

为链接添加 `.btn` 类即可显示为按钮。

## 提示

**提示**　在段落末尾添加 `{: .notice}`，即可使用提示样式。
{: .notice}

## HTML 标签

### 地址标签

<address>
  1 Infinite Loop<br /> Cupertino, CA 95014<br /> United States
</address>

### 链接标签

这是一个[链接](http://github.com "GitHub")示例。

### 缩写标签

CSS 是 Cascading Style Sheets（层叠样式表）的缩写。

*[CSS]: Cascading Style Sheets

### 作品引用标签

“代码如诗。” ---<cite>Automattic</cite>

### 行内代码标签

用 `word-wrap: break-word;` 可以让长单词在行末换行。

### 删除线标签

这个标签可以给<strike>文字加上删除线</strike>。

### 强调标签

强调标签让文字以 _斜体_ 显示。

### 插入标签

这个标签表示<ins>插入的文字</ins>。

### 键盘输入标签

这个标签表示<kbd>键盘输入</kbd>，显示效果通常接近 `<code>`。

### 预格式化标签

这个标签用于显示多行代码。

<pre>
.post-title {
  margin: 0 0 5px;
  font-weight: bold;
  font-size: 38px;
  line-height: 1.2;
  and here's a line of some really, really, really, really long text, just to see how the PRE tag handles it and to find out how it overflows;
}
</pre>

### 行内引用标签

<q>开发者，开发者，开发者……</q> &#8211;Steve Ballmer

### 加粗标签

这个标签显示 **粗体文字**。

### 下标标签

水的分子式为 H<sub>2</sub>O，其中的 2 显示为下标。

### 上标标签

以 E = MC<sup>2</sup> 为例，2 显示为上标。

### 变量标签

这个标签用于标记<var>变量</var>。
