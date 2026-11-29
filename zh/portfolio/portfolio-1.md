---
title: 四足机器人控制器
permalink: /zh/portfolio/portfolio-1/
section: portfolio
share: true
excerpt: 开源四足机器人控制器<br/><img src='/images/robot.png' width='400' height='470' alt='四足机器人平台'>
---

为了开展自己的研究，我需要搭建一套具备基本控制和估计能力的四足平台。读完 MIT Cheetah 3 关于系统设计与控制，以及利用凸模型预测控制实现动态运动的两篇论文后，我实现了文中的控制器与状态估计器。[代码已开源](https://github.com/ShuoYangRobotics/A1-QP-MPC-Controller)。

2022 年，我基于这项工作在《IEEE Robotics and Automation Letters》发表了[一篇论文](/zh/publication/2022-06-14-calibration)。

<img src='/images/gifs/kick.gif' width='400' height='226' alt='四足机器人受到踢碰后保持平衡'>

以下视频展示了控制器在真机上的表现。
<iframe width="560" height="315" src="https://www.youtube.com/embed/TP46zgruig4" title="控制器实验视频" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


<iframe width="560" height="315" src="https://www.youtube.com/embed/9oR7xTKAK3Q" title="控制器实验视频" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
